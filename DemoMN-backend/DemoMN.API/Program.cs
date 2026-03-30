using Microsoft.EntityFrameworkCore;
using DemoMN.Infrastructure.Persistence.Db;
using Generator.TableComponent.Extensions;
using Generator.TableComponent.Services;
using System.Text.Json;
using FluentValidation;
using MediatR;
using DemoMN.Application.Common.Behaviors;
using DemoMN.Application.Common.JsonConverters;
using Microsoft.Extensions.DependencyInjection;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Infrastructure.Persistence.Repositories;
using System;
using DemoMN.Application.Common.Interfaces.Services;
using DemoMN.Infrastructure.Services.Triggers;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.Converters.Add(new CustomDateTimeConverter());
        options.JsonSerializerOptions.Converters.Add(new CustomDateOnlyConverter());
    });
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddCors(options =>
{
    options.AddPolicy("CorsPolicy", corsPolicyBuilder =>
    {
        corsPolicyBuilder
            .AllowAnyMethod()
            .AllowAnyHeader()
            .AllowCredentials()
            .SetIsOriginAllowed((host) => true);
    });
});
builder.Services.AddAutoMapper(AppDomain.CurrentDomain.GetAssemblies());
builder.Services.AddOpenApi();
builder.Services.AddDbContext<DemoMNDbContext>((serviceProvider, opt) =>
opt.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));
builder.Services.AddScoped<DbContext, DemoMNDbContext>();
builder.Services.AddScoped<FilterService>();
builder.Services.AddScoped<EntitySetProvider>();
builder.Services.AddScoped<GetQueryHelper>();
builder.Services.AddValidatorsFromAssemblies(AppDomain.CurrentDomain.GetAssemblies());
builder.Services.AddMediatR(cfg =>
{
    cfg.RegisterServicesFromAssemblies(AppDomain.CurrentDomain.GetAssemblies());
    cfg.AddBehavior(typeof(IPipelineBehavior<,>), typeof(ValidationBehavior<,>));
});

builder.Services.AddScoped<IMesuliyyetRoluRepository, MesuliyyetRoluRepository>();

builder.Services.AddScoped<IMelumatMenbeyiRepository, MelumatMenbeyiRepository>();

builder.Services.AddScoped<IMedaxilRepository, MedaxilRepository>();

builder.Services.AddScoped<IMexaricRepository, MexaricRepository>();

builder.Services.AddScoped<IHerbiUcotKateqoriyasiRepository, HerbiUcotKateqoriyasiRepository>();

builder.Services.AddScoped<IFealiyyetNovuRepository, FealiyyetNovuRepository>();

builder.Services.AddScoped<ITeskilatiHuquqiFormalarRepository, TeskilatiHuquqiFormalarRepository>();

builder.Services.AddScoped<IBolusdurmeBazasiRepository, BolusdurmeBazasiRepository>();

builder.Services.AddScoped<IDovrilikRepository, DovrilikRepository>();

builder.Services.AddScoped<IVegiUcotundaDovrilikRepository, VegiUcotundaDovrilikRepository>();

builder.Services.AddScoped<IMuhasibatUcotundaHesablamaUsuluRepository, MuhasibatUcotundaHesablamaUsuluRepository>();

builder.Services.AddScoped<IFerqlerNovuRepository, FerqlerNovuRepository>();

builder.Services.AddScoped<ICinsRepository, CinsRepository>();

builder.Services.AddScoped<IKesrDereceSayiRepository, KesrDereceSayiRepository>();

builder.Services.AddScoped<IHesabinNovuRepository, HesabinNovuRepository>();

builder.Services.AddScoped<INovRepository, NovRepository>();

builder.Services.AddScoped<IKontragentinNovuRepository, KontragentinNovuRepository>();

builder.Services.AddScoped<IFond_Repository, Fond_Repository>();

builder.Services.AddScoped<IFunksionaltesnifatmaddesi_Repository, Funksionaltesnifatmaddesi_Repository>();

builder.Services.AddScoped<IBudceproqramininkodlari_Repository, Budceproqramininkodlari_Repository>();

builder.Services.AddScoped<ITesdiqedensexslerucunrollar_Repository, Tesdiqedensexslerucunrollar_Repository>();

builder.Services.AddScoped<IInzibatitesnifat_Repository, Inzibatitesnifat_Repository>();

builder.Services.AddScoped<ITeserrufatemeliyyatlari_EsasRepository, Teserrufatemeliyyatlari_EsasRepository>();

builder.Services.AddScoped<ITesnifatkodununkateqoriyasi_Repository, Tesnifatkodununkateqoriyasi_Repository>();

builder.Services.AddScoped<IVezifeler_EsasRepository, Vezifeler_EsasRepository>();

builder.Services.AddScoped<IBolme_Repository, Bolme_Repository>();

builder.Services.AddScoped<IFiliallar_Repository, Filiallar_Repository>();

builder.Services.AddScoped<IFealiyyetistiqameti_EsasRepository, Fealiyyetistiqameti_EsasRepository>();

builder.Services.AddScoped<IKassalar_EsasRepository, Kassalar_EsasRepository>();

builder.Services.AddScoped<IMuessise_UmumimelumatRepository, Muessise_UmumimelumatRepository>();

builder.Services.AddScoped<IMuessise_TabelimuessiselerRepository, Muessise_TabelimuessiselerRepository>();

builder.Services.AddScoped<ICatalog69c9533c035ef67479d606c9_EsasRepository, Catalog69c9533c035ef67479d606c9_EsasRepository>();

builder.Services.AddScoped<ICatalog69c965fb035ef67479d606ca_EsasRepository, Catalog69c965fb035ef67479d606ca_EsasRepository>();

builder.Services.AddScoped<ISenedlerintesdiqlenmesimarsrutu_ModalFormRepository, Senedlerintesdiqlenmesimarsrutu_ModalFormRepository>();

builder.Services.AddScoped<IValyutalar_EsasRepository, Valyutalar_EsasRepository>();

builder.Services.AddScoped<IValyutamezenneleriRepository, ValyutamezenneleriRepository>();

builder.Services.AddScoped<IBankhesablari_EsasRepository, Bankhesablari_EsasRepository>();

builder.Services.AddScoped<IImzahuququolanSexsler_EsasRepository, ImzahuququolanSexsler_EsasRepository>();

builder.Services.AddScoped<IKontragentler_UmumimelumatRepository, Kontragentler_UmumimelumatRepository>();

builder.Services.AddScoped<ITriggerRepository, TriggerRepository>();
builder.Services.AddScoped<ITriggerPipelineRepository, TriggerPipelineRepository>();
builder.Services.AddSingleton<ITriggerLoader, TriggerLoader>();
builder.Services.AddScoped<ITriggerExecutionService, TriggerExecutionService>();
var app = builder.Build();

app.UseSwagger();
app.UseSwaggerUI();
app.UseCors("CorsPolicy");
app.UseCors(corsPolicyBuilder => corsPolicyBuilder
    .AllowAnyHeader()
    .AllowAnyMethod()
    .AllowAnyOrigin()
);
app.UseAuthorization();

app.MapControllers();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

var summaries = new[]
{
    "Freezing", "Bracing", "Chilly", "Cool", "Mild", "Warm", "Balmy", "Hot", "Sweltering", "Scorching"
};

app.MapGet("/weatherforecast", () =>
{
    var forecast =  Enumerable.Range(1, 5).Select(index =>
        new WeatherForecast
        (
            DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
            Random.Shared.Next(-20, 55),
            summaries[Random.Shared.Next(summaries.Length)]
        ))
        .ToArray();
    return forecast;
})
.WithName("GetWeatherForecast");

app.Run();

record WeatherForecast(DateOnly Date, int TemperatureC, string? Summary)
{
    public int TemperatureF => 32 + (int)(TemperatureC / 0.5556);
}


sealed class UppercaseAcronymFirstLetterLowerNamingPolicy : JsonNamingPolicy
{
    public override string ConvertName(string name)
    {
        if (string.IsNullOrEmpty(name))
            return name;

        return IsAllUppercaseLetters(name)
            ? char.ToLowerInvariant(name[0]) + name[1..]
            : JsonNamingPolicy.CamelCase.ConvertName(name);
    }

    private static bool IsAllUppercaseLetters(string name)
    {
        var hasLetter = false;

        foreach (var c in name)
        {
            if (!char.IsLetter(c))
                continue;

            hasLetter = true;
            if (!char.IsUpper(c))
                return false;
        }

        return hasLetter;
    }
}
