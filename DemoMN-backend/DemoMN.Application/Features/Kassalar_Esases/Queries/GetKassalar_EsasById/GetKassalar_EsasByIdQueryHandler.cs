using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Kassalar_Esases.DTOs.Kassalar_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Kassalar_Esases.Queries.GetKassalar_EsasById;
public sealed class GetKassalar_EsasesQueryHandler(IKassalar_EsasRepository repository, IMapper mapper) : IRequestHandler<GetKassalar_EsasByIdQuery, Result<Kassalar_EsasDto>>
{
    public async Task<Result<Kassalar_EsasDto>> Handle(GetKassalar_EsasByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var item = await repository.GetByIdAsync(request.Id, ct: cancellationToken);
            if (item == null)
                return Result<Kassalar_EsasDto>.Fail("Not found");
            return Result<Kassalar_EsasDto>.Ok(mapper.Map<Kassalar_EsasDto>(item));
        }
        catch (Exception e)
        {
            return Result<Kassalar_EsasDto>.Fail(e.Message);
        }
    }
}