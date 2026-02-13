using Microsoft.EntityFrameworkCore;
using SeuProjeto.Models;

namespace SeuProjeto.Data
{
    public class AppDbContext : DbContext
    {
        // O construtor recebe as configurações (como a Connection String)
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        // Definimos quais classes serão transformadas em tabelas no Banco de Dados
        public DbSet<Cliente> Clientes { get; set; }
        public DbSet<Produto> Produtos { get; set; }

        // Configurações adicionais de mapeamento (Fluente API)
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Garante que o valor do produto tenha a precisão decimal correta no SQL
            modelBuilder.Entity<Produto>()
                .Property(p => p.Valor)
                .HasColumnType("decimal(18,2)");
        }
    }
}