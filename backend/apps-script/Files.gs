/**
 * Private file storage in Google Drive, next to the Church Sheet:
 *   "Church Operations Files" / Documents / <category>   — the document repository
 *   "Church Operations Files" / Finance / Deposits       — proof of deposit (finance only)
 *   "Church Operations Files" / Finance / Expenses       — invoices and receipts for expenses
 * Files are never shared or made public. The app sends file contents to signed-in people who may see the
 * record they belong to; Drive links are not handed out. Every view and upload is in the activity log.
 */
const FILES_ROOT_NAME = 'Church Operations Files';
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
const UPLOAD_EXT = /\.(png|jpe?g|gif|webp|heic|pdf|docx?|xlsx?|pptx?|csv|txt|rtf|odt|ods|odp|md|zip|mp3|mp4)$/i;
const PROOF_EXT = /\.(png|jpe?g|webp|heic|pdf)$/i;
/** First bytes each kind of file must start with (a renamed program is refused). */
const MAGIC = { pdf: [[0x25, 0x50, 0x44, 0x46]], png: [[0x89, 0x50, 0x4E, 0x47]], jpg: [[0xFF, 0xD8, 0xFF]], jpeg: [[0xFF, 0xD8, 0xFF]], gif: [[0x47, 0x49, 0x46]],
  webp: [[0x52, 0x49, 0x46, 0x46]], zip: [[0x50, 0x4B]], docx: [[0x50, 0x4B]], xlsx: [[0x50, 0x4B]], pptx: [[0x50, 0x4B]], odt: [[0x50, 0x4B]], ods: [[0x50, 0x4B]], odp: [[0x50, 0x4B]],
  doc: [[0xD0, 0xCF, 0x11, 0xE0]], xls: [[0xD0, 0xCF, 0x11, 0xE0]], ppt: [[0xD0, 0xCF, 0x11, 0xE0]] };

Object.assign(ACTIONS, {
  uploadDocument: b => uploadDocument_(b),
  openDocument: b => openDocument_(b),
  attachProof: b => attachProof_(b),
  openProof: b => openProof_(b),
});

function filesRoot_() {
  const props = PropertiesService.getScriptProperties();
  const known = props.getProperty('FILES_ROOT_ID');
  if (known) { try { const f = DriveApp.getFolderById(known); if (!f.isTrashed()) return f; } catch (e) { /* recreate below */ } }
  const ssFile = DriveApp.getFileById(SpreadsheetApp.getActiveSpreadsheet().getId());
  const parents = ssFile.getParents();
  const parent = parents.hasNext() ? parents.next() : DriveApp.getRootFolder();
  const it = parent.getFoldersByName(FILES_ROOT_NAME);
  const root = it.hasNext() ? it.next() : parent.createFolder(FILES_ROOT_NAME);
  props.setProperty('FILES_ROOT_ID', root.getId());
  return root;
}
function subfolder_(folder, name) { const it = folder.getFoldersByName(name); return it.hasNext() ? it.next() : folder.createFolder(name); }
/** Run once in the Apps Script editor after pasting: grants Drive access and creates the folders. */
function setupFolders() {
  const root = filesRoot_();
  DOC_CATEGORIES.forEach(c => subfolder_(subfolder_(root, 'Documents'), c));
  ['Deposits', 'Expenses', 'Bank slips'].forEach(c => subfolder_(subfolder_(root, 'Finance'), c));
  Logger.log('Folders ready in ' + root.getName());
}

/** Checks name, size and content of an upload; returns { bytes, name, ext }. */
function checkUpload_(b, allowed) {
  const name = String(b.name || '').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').trim().slice(0, 150);
  if (!name || !allowed.test(name)) throw userError_('That file type is not allowed here.');
  const data = String(b.data || '').replace(/\s/g, '');
  if (!data || !/^[A-Za-z0-9+/=]+$/.test(data)) throw userError_('The file could not be read. Please try again.');
  if (Math.floor(data.length * 3 / 4) > MAX_UPLOAD_BYTES) throw userError_('Files can be up to 10 MB each.');
  const bytes = Utilities.base64Decode(data);
  if (bytes.length > MAX_UPLOAD_BYTES) throw userError_('Files can be up to 10 MB each.');
  const ext = name.split('.').pop().toLowerCase(), sigs = MAGIC[ext];
  if (sigs && !sigs.some(sig => sig.every((v, i) => (bytes[i] & 255) === v))) throw userError_('That file is not really a ' + ext.toUpperCase() + ' file.');
  return { bytes, name, ext };
}
function mimeOf_(ext) {
  return { pdf: 'application/pdf', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', heic: 'image/heic', txt: 'text/plain', csv: 'text/csv',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', zip: 'application/zip' }[ext] || 'application/octet-stream';
}
function fileData_(fileId) {
  let f; try { f = DriveApp.getFileById(String(fileId)); } catch (x) { throw userError_('The file is no longer in Drive.', 'notfound'); }
  if (f.isTrashed()) throw userError_('The file is in the Drive trash.', 'notfound');
  if (f.getSize() > MAX_UPLOAD_BYTES) throw userError_('That file is too large to open here.');
  return { name: f.getName(), mime: f.getMimeType(), data: Utilities.base64Encode(f.getBlob().getBytes()) };
}

/** Upload a document (new, or a new version of an existing one). Scope and confidentiality are checked. */
function uploadDocument_(b) {
  const user = requirePerm_(b.token, 'documents.edit');
  const e = entity_('documents');
  const up = checkUpload_(b, UPLOAD_EXT);
  const meta = b.meta || {};
  let existing = meta.id ? mustFindScoped_(user, e, meta.id) : null;
  if (existing && !canEditRecord_(user, 'documents', existing)) throw userError_('You do not have access to change this.', 'forbidden');
  if (!existing) {
    const linkType = String(meta.LinkType || ''), linkId = String(meta.LinkID || '');
    if (linkType) {
      if (DOC_LINKS.indexOf(linkType) === -1) throw userError_('Unknown link.');
      mustFindScoped_(user, entity_(linkType), linkId); // must be a record they may see
      if (['expenses', 'deposits'].indexOf(linkType) !== -1 && !can_(user, 'finance.view') && !(linkType === 'expenses' && can_(user, 'expenses.request'))) throw userError_('You do not have access to this.', 'forbidden');
    }
  }
  const saved = existing ? null : saveRecord_({ token: b.token, entity: 'documents', data: { Title: meta.Title || up.name.replace(/\.[^.]+$/, ''), Category: meta.Category || 'Other', LinkType: meta.LinkType || '', LinkID: meta.LinkID || '',
    Confidential: meta.Confidential === 'yes' ? 'yes' : 'no', Owner: '', Notes: meta.Notes || '', Demo: meta.Demo } });
  const id = existing ? existing.DocID : saved.id, row = findRow_(e, id);
  const folder = subfolder_(subfolder_(filesRoot_(), 'Documents'), String(row.Category || 'Other'));
  const version = existing ? (num_(existing.Version) || 1) + 1 : 1;
  const f = folder.createFile(Utilities.newBlob(up.bytes, mimeOf_(up.ext), id + ' v' + version + ' - ' + up.name));
  f.setDescription('Church Operations Centre ' + id + ' version ' + version + ', uploaded by ' + user.Email);
  writeCells_(e, id, { FileID: f.getId(), FileName: up.name, Mime: mimeOf_(up.ext), Size: up.bytes.length, Version: version, UploadedBy: user.Email });
  log_(user.Email, existing ? 'document_new_version' : 'document_uploaded', id, up.name + ' (v' + version + ')');
  return { id, version, record: view_('documents', findRow_(e, id), user) };
}
function openDocument_(b) {
  const user = requirePerm_(b.token, 'documents.view');
  const d = mustFindScoped_(user, entity_('documents'), b.id);
  if (!d.FileID) throw userError_('No file has been uploaded for this document yet.');
  log_(user.Email, 'document_opened', d.DocID, String(d.FileName || ''));
  return fileData_(d.FileID);
}

/** Proof of deposit (finance) or an invoice/receipt for an expense (requester or finance). */
function attachProof_(b) {
  const user = requireUser_(b.token);
  const kind = String(b.kind), up = checkUpload_(b, PROOF_EXT);
  let e, rec, cols, folderName;
  if (kind === 'deposits') { if (!can_(user, 'deposits.record')) throw userError_('You do not have access to do this.', 'forbidden'); e = entity_('deposits'); rec = mustFind_(e, b.id); cols = ['ProofFileID', 'ProofName']; folderName = 'Deposits';
    if (rec.Status !== 'Recorded' && rec.ProofFileID) throw userError_('This deposit is reconciled; its proof can no longer be replaced.'); }
  else if (kind === 'banking') { e = entity_('banking'); rec = mustFindScoped_(user, e, b.id); cols = ['ProofFileID', 'ProofName']; folderName = 'Bank slips';
    const mine = String(rec.RecordedBy).toLowerCase() === user.Email;
    if (!((mine && rec.Status === 'Queried') || (can_(user, 'finance.reconcile') && rec.Status !== 'Verified' && rec.Status !== 'Reversed'))) throw userError_('A new slip can only be attached while the treasurer has a question about it.', 'forbidden'); }
  else if (kind === 'expenses') { e = entity_('expenses'); rec = mustFindScoped_(user, e, b.id); cols = ['ReceiptFileID', 'ReceiptName']; folderName = 'Expenses';
    const mine = String(rec.Requester).toLowerCase() === user.Email;
    if (!(mine && ['Draft', 'Rejected', 'Submitted'].indexOf(rec.Status) !== -1) && !can_(user, 'expenses.pay')) throw userError_('You do not have access to do this.', 'forbidden'); }
  else throw userError_('Unknown record type.');
  const id = rec[e.id], folder = subfolder_(subfolder_(filesRoot_(), 'Finance'), folderName);
  const f = folder.createFile(Utilities.newBlob(up.bytes, mimeOf_(up.ext), id + ' - ' + up.name));
  f.setDescription('Church Operations Centre ' + id + ', uploaded by ' + user.Email);
  if (rec[cols[0]]) { try { DriveApp.getFileById(String(rec[cols[0]])).setTrashed(true); } catch (x) { /* already gone */ } }
  writeCells_(e, id, { [cols[0]]: f.getId(), [cols[1]]: up.name });
  log_(user.Email, kind === 'deposits' ? 'deposit_proof_attached' : kind === 'banking' ? 'bank_slip_replaced' : 'expense_receipt_attached', id, up.name);
  if (kind === 'banking') writeCell_(e, id, 'ProofUploadedAt', new Date());
  return { attached: true, name: up.name };
}
function openProof_(b) {
  const user = requireUser_(b.token);
  const kind = String(b.kind);
  let rec, fid;
  if (kind === 'deposits') { if (!can_(user, 'finance.view')) throw userError_('You do not have access to this.', 'forbidden'); rec = mustFind_(entity_('deposits'), b.id); fid = rec.ProofFileID; }
  else if (kind === 'expenses') { rec = mustFindScoped_(user, entity_('expenses'), b.id); fid = rec.ReceiptFileID; }
  else if (kind === 'banking') { rec = mustFindScoped_(user, entity_('banking'), b.id); fid = rec.ProofFileID; }
  else throw userError_('Unknown record type.');
  if (!fid) throw userError_('No file is attached yet.');
  log_(user.Email, 'proof_opened', kind === 'deposits' ? rec.DepositID : rec.ExpenseID, '');
  return fileData_(fid);
}
