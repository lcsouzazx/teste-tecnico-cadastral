using Microsoft.EntityFrameworkCore;
using SeuProjeto.Data; 

var builder = WebApplication.CreateBuilder(args);

// Configura a Connection String que está no appsettings.json
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

// Registra o Banco de Dados SQL Server
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(connectionString));

// Configura o CORS para permitir que o React acesse a API
builder.Services.AddCors(options =>
{
    options.AddPolicy("PermitirTudo",
        policy =>
        {
            policy.AllowAnyOrigin()
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Habilita o Swagger para testes de API
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("PermitirTudo");
app.UseAuthorization();
app.MapControllers();

app.Run();