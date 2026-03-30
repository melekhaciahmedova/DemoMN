using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.CreateFealiyyetistiqameti_Esas;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.UpdateFealiyyetistiqameti_Esas;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Queries.GetFealiyyetistiqameti_EsasById;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Queries.PaginationFealiyyetistiqameti_Esases;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.DeleteFealiyyetistiqameti_Esas;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.Extensions.Options;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using DemoMN.API.Extensions;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.BulkCreateFealiyyetistiqameti_Esas;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.BulkUpdateFealiyyetistiqameti_Esas;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.BulkDeleteFealiyyetistiqameti_Esas;

using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class Fealiyyetistiqameti_EsasController(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(CreateFealiyyetistiqameti_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPut("update")]
    public async Task<IActionResult> Update(UpdateFealiyyetistiqameti_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpGet("get-by-id/{id:Guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await mediator.Send(new GetFealiyyetistiqameti_EsasByIdQuery(id));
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
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationFealiyyetistiqameti_EsasQuery(queryParams))).ToActionResult();
    [HttpDelete("delete")]
    public async Task<IActionResult> Delete(DeleteFealiyyetistiqameti_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-create")]
    public async Task<IActionResult> BulkCreate(BulkCreateFealiyyetistiqameti_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-update")]
    public async Task<IActionResult> BulkUpdate(BulkUpdateFealiyyetistiqameti_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-delete")]
    public async Task<IActionResult> BulkDelete(BulkDeleteFealiyyetistiqameti_EsasCommand command) => (await mediator.Send(command)).ToActionResult();

    // <custom-get:Fealiyyetistiqameti_Esas>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetFealiyyetistiqameti_EsasByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetFealiyyetistiqameti_EsasesCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:Fealiyyetistiqameti_Esas>

}