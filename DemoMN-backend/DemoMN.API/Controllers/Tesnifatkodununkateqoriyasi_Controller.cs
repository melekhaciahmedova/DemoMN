using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.CreateTesnifatkodununkateqoriyasi_;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.UpdateTesnifatkodununkateqoriyasi_;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Queries.GetTesnifatkodununkateqoriyasi_ById;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Queries.PaginationTesnifatkodununkateqoriyasi_s;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.DeleteTesnifatkodununkateqoriyasi_;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.Extensions.Options;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using DemoMN.API.Extensions;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.BulkCreateTesnifatkodununkateqoriyasi_;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.BulkUpdateTesnifatkodununkateqoriyasi_;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.BulkDeleteTesnifatkodununkateqoriyasi_;

using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class Tesnifatkodununkateqoriyasi_Controller(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(CreateTesnifatkodununkateqoriyasi_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPut("update")]
    public async Task<IActionResult> Update(UpdateTesnifatkodununkateqoriyasi_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpGet("get-by-id/{id:Guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await mediator.Send(new GetTesnifatkodununkateqoriyasi_ByIdQuery(id));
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
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationTesnifatkodununkateqoriyasi_Query(queryParams))).ToActionResult();
    [HttpDelete("delete")]
    public async Task<IActionResult> Delete(DeleteTesnifatkodununkateqoriyasi_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-create")]
    public async Task<IActionResult> BulkCreate(BulkCreateTesnifatkodununkateqoriyasi_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-update")]
    public async Task<IActionResult> BulkUpdate(BulkUpdateTesnifatkodununkateqoriyasi_Command command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-delete")]
    public async Task<IActionResult> BulkDelete(BulkDeleteTesnifatkodununkateqoriyasi_Command command) => (await mediator.Send(command)).ToActionResult();

    // <custom-get:Tesnifatkodununkateqoriyasi_>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetTesnifatkodununkateqoriyasi_ByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetTesnifatkodununkateqoriyasi_sCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:Tesnifatkodununkateqoriyasi_>

}