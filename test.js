import { Selector } from 'testcafe';

fixture`App Tests`
    .page`http://localhost:8080`;

test('Page loads with title', async t => {
    const title = Selector('#title');
    await t.expect(title.innerText).eql('Hello TestCafe');
});

test('Button click shows text', async t => {
    const button = Selector('#btn');
    const output = Selector('#output');

    await t.click(button);
    await t.expect(output.innerText).eql('Button clicked!');
});
