using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Inzibatitesnifat_s.DTOs.Inzibatitesnifat_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.Commands.CreateInzibatitesnifat_;
public sealed class CreateInzibatitesnifat_CommandHandler(IInzibatitesnifat_Repository repository, IMapper mapper) : IRequestHandler<CreateInzibatitesnifat_Command, Result<CreateInzibatitesnifat_Dto>>
{
    public async Task<Result<CreateInzibatitesnifat_Dto>> Handle(CreateInzibatitesnifat_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = mapper.Map<Inzibatitesnifat_>(request);
            await repository.AddAsync(entity, cancellationToken);
            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<CreateInzibatitesnifat_Dto>.Fail("Insert failed");
            var dto = mapper.Map<CreateInzibatitesnifat_Dto>(entity);
            return Result<CreateInzibatitesnifat_Dto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<CreateInzibatitesnifat_Dto>.Fail(e.Message);
        }
    }
}