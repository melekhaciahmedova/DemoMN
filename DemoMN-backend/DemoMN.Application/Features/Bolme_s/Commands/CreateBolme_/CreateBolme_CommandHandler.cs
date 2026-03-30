using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Bolme_s.DTOs.Bolme_;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Bolme_s.Commands.CreateBolme_;
public sealed class CreateBolme_CommandHandler(IBolme_Repository repository, IMapper mapper) : IRequestHandler<CreateBolme_Command, Result<CreateBolme_Dto>>
{
    public async Task<Result<CreateBolme_Dto>> Handle(CreateBolme_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = mapper.Map<Bolme_>(request);
            await repository.AddAsync(entity, cancellationToken);
            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<CreateBolme_Dto>.Fail("Insert failed");
            var dto = mapper.Map<CreateBolme_Dto>(entity);
            return Result<CreateBolme_Dto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<CreateBolme_Dto>.Fail(e.Message);
        }
    }
}