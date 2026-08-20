const APIFeatures = require('../src/utils/apiFeatures');

// minimal stand-in for a mongoose query that records calls
const fakeQuery = () => {
    const calls = {};
    const q = {};
    ['find', 'sort', 'select', 'skip', 'limit'].forEach((m) => {
        q[m] = (arg) => {
            calls[m] = calls[m] ? [...calls[m], arg] : [arg];
            return q;
        };
    });
    q.calls = calls;
    return q;
};

describe('APIFeatures', () => {
    test('filter converts gte/lte operators and drops control params', () => {
        const q = fakeQuery();
        new APIFeatures(q, { brand: 'Apple', price: { lte: '50000' }, page: '2', sort: 'price' }).filter();
        expect(q.calls.find[0]).toEqual({ brand: 'Apple', price: { $lte: '50000' } });
    });

    test('sort defaults to newest first', () => {
        const q = fakeQuery();
        new APIFeatures(q, {}).sort();
        expect(q.calls.sort[0]).toBe('-createdAt');
    });

    test('sort accepts comma separated fields', () => {
        const q = fakeQuery();
        new APIFeatures(q, { sort: '-price,name' }).sort();
        expect(q.calls.sort[0]).toBe('-price name');
    });

    test('paginate clamps page and limit', () => {
        const q = fakeQuery();
        const f = new APIFeatures(q, { page: '-3', limit: '1000' }).paginate();
        expect(f.page).toBe(1);
        expect(f.limit).toBe(100);
        expect(q.calls.skip[0]).toBe(0);
    });

    test('search only adds $text when a term is given', () => {
        const q = fakeQuery();
        new APIFeatures(q, {}).search();
        expect(q.calls.find).toBeUndefined();
        new APIFeatures(q, { search: 'iphone' }).search();
        expect(q.calls.find[0]).toEqual({ $text: { $search: 'iphone' } });
    });
});
