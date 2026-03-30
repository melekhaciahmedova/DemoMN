using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Inzibatitesnifat_s.DTOs.Inzibatitesnifat_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Queries.GetInzibatitesnifat_ById;
public sealed class GetInzibatitesnifat_sQueryHandler(IInzibatitesnifat_Repository repository, IMapper mapper) : IRequestHandler<GetInzibatitesnifat_ByIdQuery, Result<Inzibatitesnifat_Dto>>
{
    public async Task<Result<Inzibatitesnifat_Dto>> Handle(GetInzibatitesnifat_ByIdQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var item = await repository.GetByIdAsync(request.Id, ct: cancellationToken);
            if (item == null)
                return Result<Inzibatitesnifat_Dto>.Fail("Not found");
            return Result<Inzibatitesnifat_Dto>.Ok(mapper.Map<Inzibatitesnifat_Dto>(item));
        }
        catch (Exception e)
        {
            return Result<Inzibatitesnifat_Dto>.Fail(e.Message);
        }
    }
}