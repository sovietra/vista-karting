using Microsoft.AspNetCore.Mvc;
using VistaKarting.Models;

namespace VistaKarting.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PoulesController : ControllerBase
{
    // Poule data — in a real project this would come from a database
    private static readonly List<Poule> AllePoules =
    [
        new Poule
        {
            Naam = "Poule 1", Beschrijving = "Team A vs Team B",
            Datum = "14 oktober 2024", Tijd = "11:00 - 11:30", Dag = 1,
            Teams = new Teams
            {
                GroepA = ["Pieter", "Jan", "Elsa", "Lisa"],
                GroepB = ["Karel", "Elisa", "Emma", "Pablo"]
            }
        },
        new Poule
        {
            Naam = "Poule 2", Beschrijving = "Team C vs Team D",
            Datum = "14 oktober 2024", Tijd = "12:00 - 12:30", Dag = 1,
            Teams = new Teams
            {
                GroepA = ["Pieter", "Sander", "Daan", "Jesse"],
                GroepB = ["Pim", "Rob", "Nina", "Glenn"]
            }
        },
        new Poule
        {
            Naam = "Poule 3", Beschrijving = "Team E vs Team F",
            Datum = "14 oktober 2024", Tijd = "13:00 - 13:30", Dag = 1,
            Teams = new Teams
            {
                GroepA = ["Tim", "Jeffrey", "Abdul", "Bas"],
                GroepB = ["Kwek", "Kwik", "Kwak", "Quin"]
            }
        },
        new Poule
        {
            Naam = "Poule 4", Beschrijving = "Team G vs Team H",
            Datum = "14 oktober 2024", Tijd = "14:00 - 14:30", Dag = 1,
            Teams = new Teams
            {
                GroepA = ["Bob", "Pascal", "Will", "Wendy"],
                GroepB = ["Mario", "Darius", "Phil", "Jelle"]
            }
        },
        // Dag 2
        new Poule
        {
            Naam = "Poule 1", Beschrijving = "Team A vs Team B",
            Datum = "15 oktober 2024", Tijd = "11:00 - 11:30", Dag = 2,
            Teams = new Teams
            {
                GroepA = ["Lisa", "Jan", "Emma", "Karel"],
                GroepB = ["Pim", "Sander", "Pieter", "Glenn"]
            }
        },
        new Poule
        {
            Naam = "Poule 2", Beschrijving = "Team C vs Team D",
            Datum = "15 oktober 2024", Tijd = "12:00 - 12:30", Dag = 2,
            Teams = new Teams
            {
                GroepA = ["Kwik", "Kwak", "Abdul", "Tim"],
                GroepB = ["Mario", "Bob", "Wendy", "Jelle"]
            }
        },
        // Finale
        new Poule
        {
            Naam = "Finale", Beschrijving = "Kampioenschap",
            Datum = "16 oktober 2024", Tijd = "14:00 - 15:00", Dag = 3,
            Teams = new Teams
            {
                GroepA = ["Glenn", "Pim", "Emma", "Karel"],
                GroepB = ["Kwik", "Kwak", "Wendy", "Jelle"]
            }
        },
    ];

    [HttpGet]
    public IActionResult GetPoules([FromQuery] int dag = 1)
    {
        var poules = AllePoules.Where(p => p.Dag == dag).ToList();
        return Ok(poules);
    }
}
