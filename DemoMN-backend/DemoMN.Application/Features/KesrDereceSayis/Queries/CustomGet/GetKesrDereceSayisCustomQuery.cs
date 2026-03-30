
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.KesrDereceSayis.DTOs.KesrDereceSayi;
        
        namespace DemoMN.Application.Features.KesrDereceSayis.Queries.CustomGet;
        
        public sealed record GetKesrDereceSayisCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
