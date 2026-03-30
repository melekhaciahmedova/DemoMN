using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.DTOs.Funksionaltesnifatmaddesi_;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.DeleteFunksionaltesnifatmaddesi_;
public sealed class DeleteFunksionaltesnifatmaddesi_CommandHandler(IFunksionaltesnifatmaddesi_Repository repository) : IRequestHandler<DeleteFunksionaltesnifatmaddesi_Command, Result<DeleteFunksionaltesnifatmaddesi_Dto>>
{
    public async Task<Result<DeleteFunksionaltesnifatmaddesi_Dto>> Handle(DeleteFunksionaltesnifatmaddesi_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
            if (!deleted)
                return Result<DeleteFunksionaltesnifatmaddesi_Dto>.Fail("Funksionaltesnifatmaddesi_ not found");
            return Result<DeleteFunksionaltesnifatmaddesi_Dto>.Ok(new DeleteFunksionaltesnifatmaddesi_Dto { Id = request.Id }, "Success");
        }
        catch (Exception e)
        {
            return Result<DeleteFunksionaltesnifatmaddesi_Dto>.Fail(e.Message);
        }
    }
}