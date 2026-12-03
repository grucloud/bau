<!--
  The svelte keyed implementation of js-framework-benchmark, by Stefan Krause
  and contributors, Apache License 2.0:
  https://github.com/krausest/js-framework-benchmark/blob/5ae24598dffd95ae1cc7685bbd14fe7f5eacc2cd/frameworks/keyed/svelte/src/Main.svelte
  Changed: the rows from ../common/data.js, wrapped in an Item to keep its
  reactive label, the h1 title, the self-closing tags closed.
-->
<script>
	import { buildData as buildRows } from '../common/data.js';

	let data = $state.raw([]);
	let selected = $state.raw();

	const add = () => (data = [...data, ...buildData(1000)]),
		clear = () => {
			data = [];
		},
		partialUpdate = () => {
			for (let i = 0; i < data.length; i += 10) {
				const row = data[i];
				row.label = row.label + ' !!!';
			}
		},
		remove = (row) => {
			const clone = data.slice();
			clone.splice(clone.indexOf(row), 1);
			data = clone;
		},
		run = () => {
			data = buildData(1000);
		},
		runLots = () => {
			data = buildData(10000);
		},
		swapRows = () => {
			if (data.length > 998) {
				const clone = data.slice();
				const tmp = clone[1];
				clone[1] = clone[998];
				clone[998] = tmp;
				data = clone;
			}
		};

	class Item {
		id;
		label = $state.raw();
		constructor({ id, label }) {
			this.id = id;
			this.label = label;
		}
	}

	function buildData(count = 1000) {
		return buildRows(count).map((row) => new Item(row));
	}
</script>

<div class="container">
	<div class="jumbotron">
		<div class="row">
			<div class="col-md-6">
				<h1>Svelte</h1>
			</div>
			<div class="col-md-6">
				<div class="row">
					<div class="col-sm-6 smallpad">
						<button type="button" class="btn btn-primary btn-block" id="run" onclick={run}
							>Create 1,000 rows</button
						>
					</div>
					<div class="col-sm-6 smallpad">
						<button type="button" class="btn btn-primary btn-block" id="runlots" onclick={runLots}
							>Create 10,000 rows</button
						>
					</div>
					<div class="col-sm-6 smallpad">
						<button type="button" class="btn btn-primary btn-block" id="add" onclick={add}
							>Append 1,000 rows</button
						>
					</div>
					<div class="col-sm-6 smallpad">
						<button
							type="button"
							class="btn btn-primary btn-block"
							id="update"
							onclick={partialUpdate}>Update every 10th row</button
						>
					</div>
					<div class="col-sm-6 smallpad">
						<button type="button" class="btn btn-primary btn-block" id="clear" onclick={clear}
							>Clear</button
						>
					</div>
					<div class="col-sm-6 smallpad">
						<button
							type="button"
							class="btn btn-primary btn-block"
							id="swaprows"
							onclick={swapRows}>Swap Rows</button
						>
					</div>
				</div>
			</div>
		</div>
	</div>
	<table class="table table-hover table-striped test-data">
		<tbody>
			{#each data as row (row)}
				<tr class={selected === row.id ? 'danger' : ''}
					><td class="col-md-1">{row.id}</td><td class="col-md-4"
						><a
							onclick={() => {
								selected = row.id;
							}}>{row.label}</a
						></td
					><td class="col-md-1"
						><a onclick={() => remove(row)}
							><span class="glyphicon glyphicon-remove" aria-hidden="true"></span></a
						></td
					><td class="col-md-6"></td></tr
				>
			{/each}
		</tbody>
	</table>
	<span class="preloadicon glyphicon glyphicon-remove" aria-hidden="true"></span>
</div>
