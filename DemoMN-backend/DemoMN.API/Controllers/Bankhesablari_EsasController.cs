using DemoMN.Application.Features.Bankhesablari_Esases.Commands.CreateBankhesablari_Esas;
using DemoMN.Application.Features.Bankhesablari_Esases.Commands.UpdateBankhesablari_Esas;
using DemoMN.Application.Features.Bankhesablari_Esases.Queries.GetBankhesablari_EsasById;
using DemoMN.Application.Features.Bankhesablari_Esases.Queries.PaginationBankhesablari_Esases;
using DemoMN.Application.Features.Bankhesablari_Esases.Commands.DeleteBankhesablari_Esas;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.Extensions.Options;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using DemoMN.API.Extensions;
using DemoMN.Application.Features.Bankhesablari_Esases.Commands.BulkCreateBankhesablari_Esas;
using DemoMN.Application.Features.Bankhesablari_Esases.Commands.BulkUpdateBankhesablari_Esas;
using DemoMN.Application.Features.Bankhesablari_Esases.Commands.BulkDeleteBankhesablari_Esas;

using DemoMN.Application.Features.Bankhesablari_Esases.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class Bankhesablari_EsasController(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(CreateBankhesablari_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPut("update")]
    public async Task<IActionResult> Update(UpdateBankhesablari_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpGet("get-by-id/{id:Guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await mediator.Send(new GetBankhesablari_EsasByIdQuery(id));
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
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationBankhesablari_EsasQuery(queryParams))).ToActionResult();
    [HttpDelete("delete")]
    public async Task<IActionResult> Delete(DeleteBankhesablari_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-create")]
    public async Task<IActionResult> BulkCreate(BulkCreateBankhesablari_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-update")]
    public async Task<IActionResult> BulkUpdate(BulkUpdateBankhesablari_EsasCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-delete")]
    public async Task<IActionResult> BulkDelete(BulkDeleteBankhesablari_EsasCommand command) => (await mediator.Send(command)).ToActionResult();

    // <custom-get:Bankhesablari_Esas>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetBankhesablari_EsasByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetBankhesablari_EsasesCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:Bankhesablari_Esas>

}