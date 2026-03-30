using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.DTOs.Tesnifatkodununkateqoriyasi_;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.DeleteTesnifatkodununkateqoriyasi_;
public sealed class DeleteTesnifatkodununkateqoriyasi_CommandHandler(ITesnifatkodununkateqoriyasi_Repository repository) : IRequestHandler<DeleteTesnifatkodununkateqoriyasi_Command, Result<DeleteTesnifatkodununkateqoriyasi_Dto>>
{
    public async Task<Result<DeleteTesnifatkodununkateqoriyasi_Dto>> Handle(DeleteTesnifatkodununkateqoriyasi_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
            if (!deleted)
                return Result<DeleteTesnifatkodununkateqoriyasi_Dto>.Fail("Tesnifatkodununkateqoriyasi_ not found");
            return Result<DeleteTesnifatkodununkateqoriyasi_Dto>.Ok(new DeleteTesnifatkodununkateqoriyasi_Dto { Id = request.Id }, "Success");
        }
        catch (Exception e)
        {
            return Result<DeleteTesnifatkodununkateqoriyasi_Dto>.Fail(e.Message);
        }
    }
}