using DemoMN.Application.Features.VegiUcotundaDovriliks.Queries.PaginationVegiUcotundaDovriliks;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using DemoMN.API.Extensions;

using DemoMN.Application.Features.VegiUcotundaDovriliks.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class VegiUcotundaDovrilikController(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("paging")]
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationVegiUcotundaDovrilikQuery(queryParams))).ToActionResult();

    // <custom-get:VegiUcotundaDovrilik>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetVegiUcotundaDovrilikByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetVegiUcotundaDovriliksCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:VegiUcotundaDovrilik>

}