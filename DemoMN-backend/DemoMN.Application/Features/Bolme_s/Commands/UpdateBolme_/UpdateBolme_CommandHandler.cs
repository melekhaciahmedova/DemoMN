using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Bolme_s.DTOs.Bolme_;

namespace DemoMN.Application.Features.Bolme_s.Commands.UpdateBolme_;
public sealed class UpdateBolme_CommandHandler(IBolme_Repository repository, IMapper mapper) : IRequestHandler<UpdateBolme_Command, Result<UpdateBolme_Dto>>
{
    public async Task<Result<UpdateBolme_Dto>> Handle(UpdateBolme_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = await repository.GetByIdAsync(request.Id, true, cancellationToken);
            if (entity == null)
                return Result<UpdateBolme_Dto>.Fail("Bolme_ not found");
            mapper.Map(request, entity);
            entity.UpdatedAt = DateTime.Now;
            await repository.SaveAsync(cancellationToken);
            var dto = mapper.Map<UpdateBolme_Dto>(entity);
            return Result<UpdateBolme_Dto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<UpdateBolme_Dto>.Fail(e.Message);
        }
    }
}