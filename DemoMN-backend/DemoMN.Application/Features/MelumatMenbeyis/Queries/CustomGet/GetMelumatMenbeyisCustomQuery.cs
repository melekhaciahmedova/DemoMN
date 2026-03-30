
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.MelumatMenbeyis.DTOs.MelumatMenbeyi;
        
        namespace DemoMN.Application.Features.MelumatMenbeyis.Queries.CustomGet;
        
        public sealed record GetMelumatMenbeyisCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
