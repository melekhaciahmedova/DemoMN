using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Bolme_s.DTOs.Bolme_;

namespace DemoMN.Application.Features.Bolme_s.Commands.DeleteBolme_;
public sealed class DeleteBolme_CommandHandler(IBolme_Repository repository) : IRequestHandler<DeleteBolme_Command, Result<DeleteBolme_Dto>>
{
    public async Task<Result<DeleteBolme_Dto>> Handle(DeleteBolme_Command request, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
            if (!deleted)
                return Result<DeleteBolme_Dto>.Fail("Bolme_ not found");
            return Result<DeleteBolme_Dto>.Ok(new DeleteBolme_Dto { Id = request.Id }, "Success");
        }
        catch (Exception e)
        {
            return Result<DeleteBolme_Dto>.Fail(e.Message);
        }
    }
}