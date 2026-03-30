using DemoMN.Application.Features.Kontragentler_Umumimelumats.Commands.CreateKontragentler_Umumimelumat;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.Commands.UpdateKontragentler_Umumimelumat;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.Queries.GetKontragentler_UmumimelumatById;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.Queries.PaginationKontragentler_Umumimelumats;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.Commands.DeleteKontragentler_Umumimelumat;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.Extensions.Options;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using DemoMN.API.Extensions;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.Commands.BulkCreateKontragentler_Umumimelumat;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.Commands.BulkUpdateKontragentler_Umumimelumat;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.Commands.BulkDeleteKontragentler_Umumimelumat;

using DemoMN.Application.Features.Kontragentler_Umumimelumats.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class Kontragentler_UmumimelumatController(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(CreateKontragentler_UmumimelumatCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPut("update")]
    public async Task<IActionResult> Update(UpdateKontragentler_UmumimelumatCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpGet("get-by-id/{id:Guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await mediator.Send(new GetKontragentler_UmumimelumatByIdQuery(id));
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
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationKontragentler_UmumimelumatQuery(queryParams))).ToActionResult();
    [HttpDelete("delete")]
    public async Task<IActionResult> Delete(DeleteKontragentler_UmumimelumatCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-create")]
    public async Task<IActionResult> BulkCreate(BulkCreateKontragentler_UmumimelumatCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-update")]
    public async Task<IActionResult> BulkUpdate(BulkUpdateKontragentler_UmumimelumatCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-delete")]
    public async Task<IActionResult> BulkDelete(BulkDeleteKontragentler_UmumimelumatCommand command) => (await mediator.Send(command)).ToActionResult();

    // <custom-get:Kontragentler_Umumimelumat>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetKontragentler_UmumimelumatByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetKontragentler_UmumimelumatsCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:Kontragentler_Umumimelumat>

}