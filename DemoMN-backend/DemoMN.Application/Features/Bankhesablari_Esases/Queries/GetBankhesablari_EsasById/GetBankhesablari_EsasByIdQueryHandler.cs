using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Bankhesablari_Esases.DTOs.Bankhesablari_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Bankhesablari_Esases.Queries.GetBankhesablari_EsasById;
public sealed class GetBankhesablari_EsasesQueryHandler(IBankhesablari_EsasRepository repository, IMapper mapper) : IRequestHandler<GetBankhesablari_EsasByIdQuery, Result<Bankhesablari_EsasDto>>
{
    public async Task<Result<Bankhesablari_EsasDto>> Handle(GetBankhesablari_EsasByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var item = await repository.GetByIdAsync(request.Id, ct: cancellationToken);
            if (item == null)
                return Result<Bankhesablari_EsasDto>.Fail("Not found");
            return Result<Bankhesablari_EsasDto>.Ok(mapper.Map<Bankhesablari_EsasDto>(item));
        }
        catch (Exception e)
        {
            return Result<Bankhesablari_EsasDto>.Fail(e.Message);
        }
    }
}