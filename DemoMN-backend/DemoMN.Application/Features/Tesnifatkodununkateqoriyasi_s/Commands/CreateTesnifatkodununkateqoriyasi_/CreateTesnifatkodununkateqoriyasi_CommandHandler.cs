using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.DTOs.Tesnifatkodununkateqoriyasi_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.CreateTesnifatkodununkateqoriyasi_;
public sealed class CreateTesnifatkodununkateqoriyasi_CommandHandler(ITesnifatkodununkateqoriyasi_Repository repository, IMapper mapper) : IRequestHandler<CreateTesnifatkodununkateqoriyasi_Command, Result<CreateTesnifatkodununkateqoriyasi_Dto>>
{
    public async Task<Result<CreateTesnifatkodununkateqoriyasi_Dto>> Handle(CreateTesnifatkodununkateqoriyasi_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = mapper.Map<Tesnifatkodununkateqoriyasi_>(request);
            await repository.AddAsync(entity, cancellationToken);
            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<CreateTesnifatkodununkateqoriyasi_Dto>.Fail("Insert failed");
            var dto = mapper.Map<CreateTesnifatkodununkateqoriyasi_Dto>(entity);
            return Result<CreateTesnifatkodununkateqoriyasi_Dto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<CreateTesnifatkodununkateqoriyasi_Dto>.Fail(e.Message);
        }
    }
}