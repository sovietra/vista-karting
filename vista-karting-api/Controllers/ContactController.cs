using Microsoft.AspNetCore.Mvc;
using VistaKarting.Data;
using VistaKarting.Models;

namespace VistaKarting.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ContactController(AppDbContext db) : ControllerBase
{
    [HttpPost]
    public async Task<IActionResult> Verstuur([FromBody] ContactBericht bericht)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        bericht.VerzondOp = DateTime.UtcNow;
        db.ContactBerichten.Add(bericht);
        await db.SaveChangesAsync();

        return Ok(new { message = "Bericht ontvangen!" });
    }
}
