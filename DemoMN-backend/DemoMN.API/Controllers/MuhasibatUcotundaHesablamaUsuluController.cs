using DemoMN.Application.Features.MuhasibatUcotundaHesablamaUsulus.Queries.PaginationMuhasibatUcotundaHesablamaUsulus;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using DemoMN.API.Extensions;

using DemoMN.Application.Features.MuhasibatUcotundaHesablamaUsulus.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class MuhasibatUcotundaHesablamaUsuluController(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("paging")]
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationMuhasibatUcotundaHesablamaUsuluQuery(queryParams))).ToActionResult();

    // <custom-get:MuhasibatUcotundaHesablamaUsulu>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetMuhasibatUcotundaHesablamaUsuluByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetMuhasibatUcotundaHesablamaUsulusCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:MuhasibatUcotundaHesablamaUsulu>

}