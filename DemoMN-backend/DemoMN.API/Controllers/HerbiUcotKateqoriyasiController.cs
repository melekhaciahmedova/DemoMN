using DemoMN.Application.Features.HerbiUcotKateqoriyasis.Queries.PaginationHerbiUcotKateqoriyasis;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using DemoMN.API.Extensions;

using DemoMN.Application.Features.HerbiUcotKateqoriyasis.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class HerbiUcotKateqoriyasiController(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("paging")]
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationHerbiUcotKateqoriyasiQuery(queryParams))).ToActionResult();

    // <custom-get:HerbiUcotKateqoriyasi>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetHerbiUcotKateqoriyasiByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetHerbiUcotKateqoriyasisCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:HerbiUcotKateqoriyasi>

}