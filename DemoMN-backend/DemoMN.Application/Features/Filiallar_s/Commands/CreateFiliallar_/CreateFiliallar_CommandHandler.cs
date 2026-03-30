using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Filiallar_s.DTOs.Filiallar_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Filiallar_s.Commands.CreateFiliallar_;
public sealed class CreateFiliallar_CommandHandler(IFiliallar_Repository repository, IMapper mapper) : IRequestHandler<CreateFiliallar_Command, Result<CreateFiliallar_Dto>>
{
    public async Task<Result<CreateFiliallar_Dto>> Handle(CreateFiliallar_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = mapper.Map<Filiallar_>(request);
            await repository.AddAsync(entity, cancellationToken);
            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<CreateFiliallar_Dto>.Fail("Insert failed");
            var dto = mapper.Map<CreateFiliallar_Dto>(entity);
            return Result<CreateFiliallar_Dto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<CreateFiliallar_Dto>.Fail(e.Message);
        }
    }
}