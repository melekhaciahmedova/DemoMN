using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Fond_s.DTOs.Fond_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Fond_s.Commands.CreateFond_;
public sealed class CreateFond_CommandHandler(IFond_Repository repository, IMapper mapper) : IRequestHandler<CreateFond_Command, Result<CreateFond_Dto>>
{
    public async Task<Result<CreateFond_Dto>> Handle(CreateFond_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = mapper.Map<Fond_>(request);
            await repository.AddAsync(entity, cancellationToken);
            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<CreateFond_Dto>.Fail("Insert failed");
            var dto = mapper.Map<CreateFond_Dto>(entity);
            return Result<CreateFond_Dto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<CreateFond_Dto>.Fail(e.Message);
        }
    }
}