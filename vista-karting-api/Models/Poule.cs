namespace VistaKarting.Models;

public class Poule
{
    public string Naam { get; set; } = string.Empty;
    public string Beschrijving { get; set; } = string.Empty;
    public string Datum { get; set; } = string.Empty;
    public string Tijd { get; set; } = string.Empty;
    public int Dag { get; set; }
    public Teams Teams { get; set; } = new();
}

public class Teams
{
    public List<string> GroepA { get; set; } = [];
    public List<string> GroepB { get; set; } = [];
}
