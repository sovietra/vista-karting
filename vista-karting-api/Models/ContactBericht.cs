namespace VistaKarting.Models;

public class ContactBericht
{
    public int Id { get; set; }
    public string Naam { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string? Telefoon { get; set; }
    public string Onderwerp { get; set; } = string.Empty;
    public string Bericht { get; set; } = string.Empty;
    public DateTime VerzondOp { get; set; } = DateTime.UtcNow;
}
