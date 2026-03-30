using DemoMN.Application.Features.BolusdurmeBazasis.Queries.PaginationBolusdurmeBazasis;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using DemoMN.API.Extensions;

using DemoMN.Application.Features.BolusdurmeBazasis.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class BolusdurmeBazasiController(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("paging")]
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationBolusdurmeBazasiQuery(queryParams))).ToActionResult();

    // <custom-get:BolusdurmeBazasi>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetBolusdurmeBazasiByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetBolusdurmeBazasisCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:BolusdurmeBazasi>

}