using Microsoft.EntityFrameworkCore;
using VistaKarting.Models;

namespace VistaKarting.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Student> Studenten { get; set; }
    public DbSet<ContactBericht> ContactBerichten { get; set; }
}
