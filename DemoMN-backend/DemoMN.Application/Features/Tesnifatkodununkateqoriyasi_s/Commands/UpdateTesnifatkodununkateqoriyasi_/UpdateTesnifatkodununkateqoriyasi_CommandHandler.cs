using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.DTOs.Tesnifatkodununkateqoriyasi_;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.UpdateTesnifatkodununkateqoriyasi_;
public sealed class UpdateTesnifatkodununkateqoriyasi_CommandHandler(ITesnifatkodununkateqoriyasi_Repository repository, IMapper mapper) : IRequestHandler<UpdateTesnifatkodununkateqoriyasi_Command, Result<UpdateTesnifatkodununkateqoriyasi_Dto>>
{
    public async Task<Result<UpdateTesnifatkodununkateqoriyasi_Dto>> Handle(UpdateTesnifatkodununkateqoriyasi_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = await repository.GetByIdAsync(request.Id, true, cancellationToken);
            if (entity == null)
                return Result<UpdateTesnifatkodununkateqoriyasi_Dto>.Fail("Tesnifatkodununkateqoriyasi_ not found");
            mapper.Map(request, entity);
            entity.UpdatedAt = DateTime.Now;
            await repository.SaveAsync(cancellationToken);
            var dto = mapper.Map<UpdateTesnifatkodununkateqoriyasi_Dto>(entity);
            return Result<UpdateTesnifatkodununkateqoriyasi_Dto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<UpdateTesnifatkodununkateqoriyasi_Dto>.Fail(e.Message);
        }
    }
}