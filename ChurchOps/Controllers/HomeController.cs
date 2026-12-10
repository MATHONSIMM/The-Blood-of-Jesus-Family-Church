using ChurchOps.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

namespace ChurchOps.Controllers;

/// <summary>
/// Public pages of The Blood of Jesus Family Church. The full public website comes in a later stage
/// (it depends on content the church approves); for now: a welcome page, the online membership
/// registration (the one link into the Operations Centre) and the privacy notice.
/// </summary>
public class HomeController : Controller
{
    private readonly SiteSettings _site;
    public HomeController(IOptions<SiteSettings> site) { _site = site.Value; }

    [HttpGet("/")] public IActionResult Index() => View();

    /// <summary>Become a member: guided form that sends a pending application to the Operations Centre for review.</summary>
    [HttpGet("/register")] public IActionResult Register() => View();

    [HttpGet("/privacy")] public IActionResult Privacy() => View();

    [HttpGet("/sitemap.xml")]
    public IActionResult Sitemap()
    {
        var b = _site.BaseUrl.TrimEnd('/');
        var paths = new[] { "/", "/register", "/privacy" };
        var xml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">"
            + string.Concat(paths.Select(p => $"<url><loc>{b}{p}</loc></url>")) + "</urlset>\n";
        return Content(xml, "application/xml");
    }

    [HttpGet("/robots.txt")]
    public IActionResult Robots() => Content($"User-agent: *\nDisallow: /portal\nSitemap: {_site.BaseUrl.TrimEnd('/')}/sitemap.xml\n", "text/plain");

    [HttpGet("/error/{code:int?}")]
    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error(int? code)
    {
        Response.StatusCode = code ?? 500;
        return View(code ?? 500);
    }
}
