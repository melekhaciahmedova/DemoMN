
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.DTOs.Tesnifatkodununkateqoriyasi_;
        
        namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Queries.CustomGet;
        
        public sealed record GetTesnifatkodununkateqoriyasi_sCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
