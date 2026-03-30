using DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Commands.CreateCatalog69c965fb035ef67479d606ca_Esas;
using DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Commands.UpdateCatalog69c965fb035ef67479d606ca_Esas;
using DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Queries.GetCatalog69c965fb035ef67479d606ca_EsasById;
using DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Queries.PaginationCatalog69c965fb035ef67479d606ca_Esases;
using DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Commands.DeleteCatalog69c965fb035ef67479d606ca_Esas;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.Extensions.Options;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using DemoMN.API.Extensions;
using DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Commands.BulkCreateCatalog69c965fb035ef67479d606ca_Esas;
using DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Commands.BulkUpdateCatalog69c965fb035ef67479d606ca_Esas;
using DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Commands.BulkDeleteCatalog69c965fb035ef67479d606ca_Esas;

using DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class Catalog69c965fb035ef67479d606ca_EsasController(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(CreateCatalog69c965fb035ef67479d606ca_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPut("update")]
    public async Task<IActionResult> Update(UpdateCatalog69c965fb035ef67479d606ca_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpGet("get-by-id/{id:Guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await mediator.Send(new GetCatalog69c965fb035ef67479d606ca_EsasByIdQuery(id));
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
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationCatalog69c965fb035ef67479d606ca_EsasQuery(queryParams))).ToActionResult();
    [HttpDelete("delete")]
    public async Task<IActionResult> Delete(DeleteCatalog69c965fb035ef67479d606ca_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-create")]
    public async Task<IActionResult> BulkCreate(BulkCreateCatalog69c965fb035ef67479d606ca_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-update")]
    public async Task<IActionResult> BulkUpdate(BulkUpdateCatalog69c965fb035ef67479d606ca_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-delete")]
    public async Task<IActionResult> BulkDelete(BulkDeleteCatalog69c965fb035ef67479d606ca_EsasCommand command) => (await mediator.Send(command)).ToActionResult();

    // <custom-get:Catalog69c965fb035ef67479d606ca_Esas>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetCatalog69c965fb035ef67479d606ca_EsasByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetCatalog69c965fb035ef67479d606ca_EsasesCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:Catalog69c965fb035ef67479d606ca_Esas>

}