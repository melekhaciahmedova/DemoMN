using DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.CreateMuessise_Tabelimuessiseler;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.UpdateMuessise_Tabelimuessiseler;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.Queries.GetMuessise_TabelimuessiselerById;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.Queries.PaginationMuessise_Tabelimuessiselers;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.DeleteMuessise_Tabelimuessiseler;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.Extensions.Options;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using DemoMN.API.Extensions;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.BulkCreateMuessise_Tabelimuessiseler;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.BulkUpdateMuessise_Tabelimuessiseler;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.BulkDeleteMuessise_Tabelimuessiseler;

using DemoMN.Application.Features.Muessise_Tabelimuessiselers.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class Muessise_TabelimuessiselerController(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(CreateMuessise_TabelimuessiselerCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPut("update")]
    public async Task<IActionResult> Update(UpdateMuessise_TabelimuessiselerCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpGet("get-by-id/{id:Guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await mediator.Send(new GetMuessise_TabelimuessiselerByIdQuery(id));
        return result.ToActionResult(_ =>
        {
            var serializerOptions = new JsonSerializerOptions(jsonOptions.Value.JsonSerializerOptions)
            {
                PropertyNamingPolicy = new UppercaseAcronymFirstLetterLowerNamingPolicy(),
                DictionaryKeyPolicy = new UppercaseAcronymFirstLetterLowerNamingPolicy()
            };
            return new JsonResult(result, serializerOptions);
        });
    }

    [HttpPost("paging")]
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationMuessise_TabelimuessiselerQuery(queryParams))).ToActionResult();
    [HttpDelete("delete")]
    public async Task<IActionResult> Delete(DeleteMuessise_TabelimuessiselerCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-create")]
    public async Task<IActionResult> BulkCreate(BulkCreateMuessise_TabelimuessiselerCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-update")]
    public async Task<IActionResult> BulkUpdate(BulkUpdateMuessise_TabelimuessiselerCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-delete")]
    public async Task<IActionResult> BulkDelete(BulkDeleteMuessise_TabelimuessiselerCommand command) => (await mediator.Send(command)).ToActionResult();

    // <custom-get:Muessise_Tabelimuessiseler>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetMuessise_TabelimuessiselerByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetMuessise_TabelimuessiselersCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:Muessise_Tabelimuessiseler>

}