using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Vezifeler_Esases.DTOs.Vezifeler_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Vezifeler_Esases.Queries.GetVezifeler_EsasById;
public sealed class GetVezifeler_EsasesQueryHandler(IVezifeler_EsasRepository repository, IMapper mapper) : IRequestHandler<GetVezifeler_EsasByIdQuery, Result<Vezifeler_EsasDto>>
{
    public async Task<Result<Vezifeler_EsasDto>> Handle(GetVezifeler_EsasByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var item = await repository.GetByIdAsync(request.Id, ct: cancellationToken);
            if (item == null)
                return Result<Vezifeler_EsasDto>.Fail("Not found");
            return Result<Vezifeler_EsasDto>.Ok(mapper.Map<Vezifeler_EsasDto>(item));
        }
        catch (Exception e)
        {
            return Result<Vezifeler_EsasDto>.Fail(e.Message);
        }
    }
}