
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Budceproqramininkodlari_s.DTOs.Budceproqramininkodlari_;
        
        namespace DemoMN.Application.Features.Budceproqramininkodlari_s.Queries.CustomGet;
        
        public sealed record GetBudceproqramininkodlari_sCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
