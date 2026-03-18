using Microsoft.AspNetCore.Mvc;
using VistaKarting.Data;
using VistaKarting.Models;

namespace VistaKarting.Controllers;

[ApiController]
[Route("api/[controller]")]
public class RegistrationController(AppDbContext db) : ControllerBase
{
    [HttpPost]
    public async Task<IActionResult> Register([FromBody] Student student)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        student.AangemaaktOp = DateTime.UtcNow;
        db.Studenten.Add(student);
        await db.SaveChangesAsync();

        return Ok(new { message = "Inschrijving gelukt!", id = student.Id });
    }

    [HttpGet]
    public IActionResult GetAll()
    {
        var studenten = db.Studenten
            .OrderByDescending(s => s.AangemaaktOp)
            .ToList();
        return Ok(studenten);
    }
}
