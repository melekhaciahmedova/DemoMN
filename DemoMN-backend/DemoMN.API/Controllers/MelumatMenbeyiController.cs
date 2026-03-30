using DemoMN.Application.Features.MelumatMenbeyis.Queries.PaginationMelumatMenbeyis;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using DemoMN.API.Extensions;

using DemoMN.Application.Features.MelumatMenbeyis.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class MelumatMenbeyiController(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("paging")]
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationMelumatMenbeyiQuery(queryParams))).ToActionResult();

    // <custom-get:MelumatMenbeyi>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetMelumatMenbeyiByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetMelumatMenbeyisCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:MelumatMenbeyi>

}