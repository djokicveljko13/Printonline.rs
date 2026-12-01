using System.Text.Json.Serialization;
using Microsoft.EntityFrameworkCore;
using PrintOnline.Api.Data;

var builder = WebApplication.CreateBuilder(args);

// Connection string (adresa baze + lozinka) se ne čuva u kodu.
// U razvoju dolazi iz user-secrets, a na serveru iz promenljivih okruženja.
var connectionString = builder.Configuration.GetConnectionString("PrintOnline")
    ?? throw new InvalidOperationException("Nedostaje connection string 'PrintOnline' (user-secrets).");

// Od sada API može da dobije gotov AppDbContext (npr. u kontroleru) i on priča sa PostgreSQL-om.
builder.Services.AddDbContext<AppDbContext>(options => options.UseNpgsql(connectionString));

// Add services to the container.

// Enum (npr. NacinObracuna) šaljemo kao tekst ("PoKomadu"), a ne kao broj (0).
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
    });

// CORS: u razvoju frontend (localhost:3000) i API (localhost:5010) su dve različite adrese,
// pa browser bez ovoga blokira odgovor. Dozvoljavamo samo GET sa adrese frontenda.
// Na serveru ovo ne uključujemo, jer će Nginx servirati i sajt i API na istoj adresi.
builder.Services.AddCors(options =>
{
    options.AddPolicy("Razvoj", policy =>
    {
        policy.WithOrigins("http://localhost:3000")
              .WithMethods("GET")
              .AllowAnyHeader();
    });
});

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    // Mašinski opis API-ja (JSON) na /openapi/v1.json
    app.MapOpenApi();

    // Stranica za čitanje i isprobavanje tog opisa, na /swagger
    app.UseSwaggerUI(options =>
    {
        options.SwaggerEndpoint("/openapi/v1.json", "PrintOnline API");
        options.RoutePrefix = "swagger";
    });
}

// U razvoju radimo preko http, a preusmeravanje na https bi pokvarilo pozive sa frontenda.
// Na VPS-u ćemo pri deployu proveriti ko radi preusmeravanje (Nginx).
if (!app.Environment.IsDevelopment())
{
    app.UseHttpsRedirection();
}

// CORS pravilo važi samo u razvoju (vidi gore). Mora pre UseAuthorization.
if (app.Environment.IsDevelopment())
{
    app.UseCors("Razvoj");
}

app.UseAuthorization();

app.MapControllers();

app.Run();
