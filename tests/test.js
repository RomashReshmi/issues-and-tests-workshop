import { Selector } from 'testcafe';

fixture`App Tests`
    .page('http://127.0.0.1:8080')
    .beforeEach(async t => {
        await t.wait(500); // give browser time
    });

test('Page loads with title', async t => {
    const title = Selector('#title');

    await t
        .expect(title.exists).ok()
        .expect(title.innerText).eql('Hello TestCafe');
});

test('Button click shows text', async t => {
    const button = Selector('#btn');
    const output = Selector('#output');

    await t
        .click(button)
        .expect(output.innerText).eql('Button clicked!');
});
