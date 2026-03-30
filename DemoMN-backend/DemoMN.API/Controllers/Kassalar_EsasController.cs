using DemoMN.Application.Features.Kassalar_Esases.Commands.CreateKassalar_Esas;
using DemoMN.Application.Features.Kassalar_Esases.Commands.UpdateKassalar_Esas;
using DemoMN.Application.Features.Kassalar_Esases.Queries.GetKassalar_EsasById;
using DemoMN.Application.Features.Kassalar_Esases.Queries.PaginationKassalar_Esases;
using DemoMN.Application.Features.Kassalar_Esases.Commands.DeleteKassalar_Esas;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.Extensions.Options;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using DemoMN.API.Extensions;
using DemoMN.Application.Features.Kassalar_Esases.Commands.BulkCreateKassalar_Esas;
using DemoMN.Application.Features.Kassalar_Esases.Commands.BulkUpdateKassalar_Esas;
using DemoMN.Application.Features.Kassalar_Esases.Commands.BulkDeleteKassalar_Esas;

using DemoMN.Application.Features.Kassalar_Esases.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class Kassalar_EsasController(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(CreateKassalar_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPut("update")]
    public async Task<IActionResult> Update(UpdateKassalar_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpGet("get-by-id/{id:Guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await mediator.Send(new GetKassalar_EsasByIdQuery(id));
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
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationKassalar_EsasQuery(queryParams))).ToActionResult();
    [HttpDelete("delete")]
    public async Task<IActionResult> Delete(DeleteKassalar_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-create")]
    public async Task<IActionResult> BulkCreate(BulkCreateKassalar_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-update")]
    public async Task<IActionResult> BulkUpdate(BulkUpdateKassalar_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-delete")]
    public async Task<IActionResult> BulkDelete(BulkDeleteKassalar_EsasCommand command) => (await mediator.Send(command)).ToActionResult();

    // <custom-get:Kassalar_Esas>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetKassalar_EsasByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetKassalar_EsasesCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:Kassalar_Esas>

}