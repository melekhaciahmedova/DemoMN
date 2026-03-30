using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.DTOs.Catalog69c965fb035ef67479d606ca_Esas;

namespace DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Commands.UpdateCatalog69c965fb035ef67479d606ca_Esas;
public sealed class UpdateCatalog69c965fb035ef67479d606ca_EsasCommandHandler(ICatalog69c965fb035ef67479d606ca_EsasRepository repository, IMapper mapper) : IRequestHandler<UpdateCatalog69c965fb035ef67479d606ca_EsasCommand, Result<UpdateCatalog69c965fb035ef67479d606ca_EsasDto>>
{
    public async Task<Result<UpdateCatalog69c965fb035ef67479d606ca_EsasDto>> Handle(UpdateCatalog69c965fb035ef67479d606ca_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = await repository.GetByIdAsync(request.Id, true, cancellationToken);
            if (entity == null)
                return Result<UpdateCatalog69c965fb035ef67479d606ca_EsasDto>.Fail("Catalog69c965fb035ef67479d606ca_Esas not found");
            mapper.Map(request, entity);
            entity.UpdatedAt = DateTime.Now;
            await repository.SaveAsync(cancellationToken);
            var dto = mapper.Map<UpdateCatalog69c965fb035ef67479d606ca_EsasDto>(entity);
            return Result<UpdateCatalog69c965fb035ef67479d606ca_EsasDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<UpdateCatalog69c965fb035ef67479d606ca_EsasDto>.Fail(e.Message);
        }
    }
}