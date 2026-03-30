using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Budceproqramininkodlari_s.DTOs.Budceproqramininkodlari_;

namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.DeleteBudceproqramininkodlari_;
public sealed class DeleteBudceproqramininkodlari_CommandHandler(IBudceproqramininkodlari_Repository repository) : IRequestHandler<DeleteBudceproqramininkodlari_Command, Result<DeleteBudceproqramininkodlari_Dto>>
{
    public async Task<Result<DeleteBudceproqramininkodlari_Dto>> Handle(DeleteBudceproqramininkodlari_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
            if (!deleted)
                return Result<DeleteBudceproqramininkodlari_Dto>.Fail("Budceproqramininkodlari_ not found");
            return Result<DeleteBudceproqramininkodlari_Dto>.Ok(new DeleteBudceproqramininkodlari_Dto { Id = request.Id }, "Success");
        }
        catch (Exception e)
        {
            return Result<DeleteBudceproqramininkodlari_Dto>.Fail(e.Message);
        }
    }
}