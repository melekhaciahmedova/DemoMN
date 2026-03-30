using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Commands.CreateImzahuququolanSexsler_Esas;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Commands.UpdateImzahuququolanSexsler_Esas;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Queries.GetImzahuququolanSexsler_EsasById;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Queries.PaginationImzahuququolanSexsler_Esases;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Commands.DeleteImzahuququolanSexsler_Esas;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.Extensions.Options;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using DemoMN.API.Extensions;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Commands.BulkCreateImzahuququolanSexsler_Esas;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Commands.BulkUpdateImzahuququolanSexsler_Esas;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Commands.BulkDeleteImzahuququolanSexsler_Esas;

using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class ImzahuququolanSexsler_EsasController(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(CreateImzahuququolanSexsler_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPut("update")]
    public async Task<IActionResult> Update(UpdateImzahuququolanSexsler_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpGet("get-by-id/{id:Guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await mediator.Send(new GetImzahuququolanSexsler_EsasByIdQuery(id));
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
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationImzahuququolanSexsler_EsasQuery(queryParams))).ToActionResult();
    [HttpDelete("delete")]
    public async Task<IActionResult> Delete(DeleteImzahuququolanSexsler_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-create")]
    public async Task<IActionResult> BulkCreate(BulkCreateImzahuququolanSexsler_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-update")]
    public async Task<IActionResult> BulkUpdate(BulkUpdateImzahuququolanSexsler_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-delete")]
    public async Task<IActionResult> BulkDelete(BulkDeleteImzahuququolanSexsler_EsasCommand command) => (await mediator.Send(command)).ToActionResult();

    // <custom-get:ImzahuququolanSexsler_Esas>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetImzahuququolanSexsler_EsasByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetImzahuququolanSexsler_EsasesCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:ImzahuququolanSexsler_Esas>

}