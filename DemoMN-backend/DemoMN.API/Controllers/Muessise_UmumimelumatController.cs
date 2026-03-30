using DemoMN.Application.Features.Muessise_Umumimelumats.Commands.CreateMuessise_Umumimelumat;
using DemoMN.Application.Features.Muessise_Umumimelumats.Commands.UpdateMuessise_Umumimelumat;
using DemoMN.Application.Features.Muessise_Umumimelumats.Queries.GetMuessise_UmumimelumatById;
using DemoMN.Application.Features.Muessise_Umumimelumats.Queries.PaginationMuessise_Umumimelumats;
using DemoMN.Application.Features.Muessise_Umumimelumats.Commands.DeleteMuessise_Umumimelumat;
using DemoMN.Application.Common.BaseGenerics;
using MediatR;
using Microsoft.Extensions.Options;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using DemoMN.API.Extensions;
using DemoMN.Application.Features.Muessise_Umumimelumats.Commands.BulkCreateMuessise_Umumimelumat;
using DemoMN.Application.Features.Muessise_Umumimelumats.Commands.BulkUpdateMuessise_Umumimelumat;
using DemoMN.Application.Features.Muessise_Umumimelumats.Commands.BulkDeleteMuessise_Umumimelumat;

using DemoMN.Application.Features.Muessise_Umumimelumats.Queries.CustomGet;
namespace DemoMN.API.Controllers;
[Route("api/[controller]")]
[ApiController]
public class Muessise_UmumimelumatController(IMediator mediator, IOptions<JsonOptions> jsonOptions) : ControllerBase
{
    [HttpPost("create")]
    public async Task<IActionResult> Create(CreateMuessise_UmumimelumatCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPut("update")]
    public async Task<IActionResult> Update(UpdateMuessise_UmumimelumatCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpGet("get-by-id/{id:Guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await mediator.Send(new GetMuessise_UmumimelumatByIdQuery(id));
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
    public async Task<IActionResult> Paged([FromBody] QueryParams queryParams) => (await mediator.Send(new PaginationMuessise_UmumimelumatQuery(queryParams))).ToActionResult();
    [HttpDelete("delete")]
    public async Task<IActionResult> Delete(DeleteMuessise_UmumimelumatCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-create")]
    public async Task<IActionResult> BulkCreate(BulkCreateMuessise_UmumimelumatCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-update")]
    public async Task<IActionResult> BulkUpdate(BulkUpdateMuessise_UmumimelumatCommand command) => (await mediator.Send(command)).ToActionResult();
    [HttpPost("bulk-delete")]
    public async Task<IActionResult> BulkDelete(BulkDeleteMuessise_UmumimelumatCommand command) => (await mediator.Send(command)).ToActionResult();

    // <custom-get:Muessise_Umumimelumat>
    [HttpGet("getCustom/{id:Guid}")]
    public async Task<IActionResult> GetByIdCustom(Guid id, string fields) => (await mediator.Send(new GetMuessise_UmumimelumatByIdCustomQuery(id, fields))).ToActionResult();
    [HttpPost("GetAllCustom")]
    public async Task<IActionResult> GetAllCustom([FromBody] QueryParams queryParams,[FromQuery] string fields) => (await mediator.Send(new GetMuessise_UmumimelumatsCustomQuery(queryParams, fields))).ToActionResult();
    // </custom-get:Muessise_Umumimelumat>

}