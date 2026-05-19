// Chainable helpers to turn query-string params into a mongoose query.
// e.g. /products?brand=Apple&price[lte]=50000&sort=-price&fields=name,price&page=2&limit=20
class APIFeatures {
    constructor(query, queryString) {
        this.query = query;
        this.queryString = queryString;
    }

    filter() {
        const queryObj = { ...this.queryString };
        ['page', 'sort', 'limit', 'fields', 'search'].forEach(el => delete queryObj[el]);

        // price[gte]=100 -> { price: { $gte: 100 } }
        let queryStr = JSON.stringify(queryObj);
        queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, match => `$${match}`);

        this.query = this.query.find(JSON.parse(queryStr));
        return this;
    }

    search() {
        if (this.queryString.search) {
            this.query = this.query.find({ $text: { $search: this.queryString.search } });
        }
        return this;
    }

    sort() {
        if (this.queryString.sort) {
            this.query = this.query.sort(this.queryString.sort.split(',').join(' '));
        } else {
            this.query = this.query.sort('-createdAt');
        }
        return this;
    }

    limitFields() {
        if (this.queryString.fields) {
            this.query = this.query.select(this.queryString.fields.split(',').join(' '));
        } else {
            this.query = this.query.select('-__v');
        }
        return this;
    }

    paginate() {
        const page = Math.max(parseInt(this.queryString.page, 10) || 1, 1);
        const limit = Math.min(Math.max(parseInt(this.queryString.limit, 10) || 20, 1), 100);
        this.page = page;
        this.limit = limit;
        this.query = this.query.skip((page - 1) * limit).limit(limit);
        return this;
    }
}

module.exports = APIFeatures;
