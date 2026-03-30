using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Budceproqramininkodlari_s.DTOs.Budceproqramininkodlari_;

namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.UpdateBudceproqramininkodlari_;
public sealed class UpdateBudceproqramininkodlari_CommandHandler(IBudceproqramininkodlari_Repository repository, IMapper mapper) : IRequestHandler<UpdateBudceproqramininkodlari_Command, Result<UpdateBudceproqramininkodlari_Dto>>
{
    public async Task<Result<UpdateBudceproqramininkodlari_Dto>> Handle(UpdateBudceproqramininkodlari_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var entity = await repository.GetByIdAsync(request.Id, true, cancellationToken);
            if (entity == null)
                return Result<UpdateBudceproqramininkodlari_Dto>.Fail("Budceproqramininkodlari_ not found");
            mapper.Map(request, entity);
            entity.UpdatedAt = DateTime.Now;
            await repository.SaveAsync(cancellationToken);
            var dto = mapper.Map<UpdateBudceproqramininkodlari_Dto>(entity);
            return Result<UpdateBudceproqramininkodlari_Dto>.Ok(dto, message: "Success");
        }
        catch (Exception e)
        {
            return Result<UpdateBudceproqramininkodlari_Dto>.Fail(e.Message);
        }
    }
}