using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.DTOs.Catalog69c9533c035ef67479d606c9_Esas;

namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Commands.UpdateCatalog69c9533c035ef67479d606c9_Esas;
public sealed class UpdateCatalog69c9533c035ef67479d606c9_EsasCommandHandler(ICatalog69c9533c035ef67479d606c9_EsasRepository repository, IMapper mapper) : IRequestHandler<UpdateCatalog69c9533c035ef67479d606c9_EsasCommand, Result<UpdateCatalog69c9533c035ef67479d606c9_EsasDto>>
{
    public async Task<Result<UpdateCatalog69c9533c035ef67479d606c9_EsasDto>> Handle(UpdateCatalog69c9533c035ef67479d606c9_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = await repository.GetByIdAsync(request.Id, true, cancellationToken);
            if (entity == null)
                return Result<UpdateCatalog69c9533c035ef67479d606c9_EsasDto>.Fail("Catalog69c9533c035ef67479d606c9_Esas not found");
            mapper.Map(request, entity);
            entity.UpdatedAt = DateTime.Now;
            await repository.SaveAsync(cancellationToken);
            var dto = mapper.Map<UpdateCatalog69c9533c035ef67479d606c9_EsasDto>(entity);
            return Result<UpdateCatalog69c9533c035ef67479d606c9_EsasDto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<UpdateCatalog69c9533c035ef67479d606c9_EsasDto>.Fail(e.Message);
        }
    }
}