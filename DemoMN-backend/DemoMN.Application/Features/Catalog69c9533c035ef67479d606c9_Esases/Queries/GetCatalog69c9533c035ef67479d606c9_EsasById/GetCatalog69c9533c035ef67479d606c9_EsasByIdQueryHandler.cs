using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.DTOs.Catalog69c9533c035ef67479d606c9_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Queries.GetCatalog69c9533c035ef67479d606c9_EsasById;
public sealed class GetCatalog69c9533c035ef67479d606c9_EsasesQueryHandler(ICatalog69c9533c035ef67479d606c9_EsasRepository repository, IMapper mapper) : IRequestHandler<GetCatalog69c9533c035ef67479d606c9_EsasByIdQuery, Result<Catalog69c9533c035ef67479d606c9_EsasDto>>
{
    public async Task<Result<Catalog69c9533c035ef67479d606c9_EsasDto>> Handle(GetCatalog69c9533c035ef67479d606c9_EsasByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var item = await repository.GetByIdAsync(request.Id, ct: cancellationToken);
            if (item == null)
                return Result<Catalog69c9533c035ef67479d606c9_EsasDto>.Fail("Not found");
            return Result<Catalog69c9533c035ef67479d606c9_EsasDto>.Ok(mapper.Map<Catalog69c9533c035ef67479d606c9_EsasDto>(item));
        }
        catch (Exception e)
        {
            return Result<Catalog69c9533c035ef67479d606c9_EsasDto>.Fail(e.Message);
        }
    }
}