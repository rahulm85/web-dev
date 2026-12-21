import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
type Entry = {id?:number; description:string; amount:number; type:'INCOME'|'EXPENSE'; date:string; category:string};
@Component({
 selector:'app-root', standalone:true, imports:[CommonModule,FormsModule],
 template:`
 <header><div class="brand">◈ LedgerFlow</div><span>Personal finance workspace</span></header>
 <main><div class="eyebrow">FINANCE DASHBOARD</div><h1>Transaction overview</h1>
 <p class="muted">Track income and expenses in one place.</p>
 <section class="cards"><article><small>Balance</small><strong>{{income-expenses | currency:'INR'}}</strong></article>
 <article><small>Income</small><strong class="positive">{{income | currency:'INR'}}</strong></article>
 <article><small>Expenses</small><strong class="negative">{{expenses | currency:'INR'}}</strong></article></section>
 <section class="panel"><h2>{{editing ? 'Edit transaction' : 'New transaction'}}</h2>
 <form (ngSubmit)="save()" #form="ngForm">
 <label>Description<input name="description" [(ngModel)]="draft.description" required></label>
 <label>Amount<input name="amount" type="number" min="0.01" step="0.01" [(ngModel)]="draft.amount" required></label>
 <label>Type<select name="type" [(ngModel)]="draft.type"><option>INCOME</option><option>EXPENSE</option></select></label>
 <label>Date<input name="date" type="date" [(ngModel)]="draft.date" required></label>
 <label>Category<input name="category" [(ngModel)]="draft.category" required></label>
 <button [disabled]="form.invalid">{{editing ? 'Update' : 'Add transaction'}}</button>
 <button type="button" class="secondary" *ngIf="editing" (click)="reset()">Cancel</button>
 </form></section>
 <section class="panel"><div class="row"><h2>Transaction history</h2>
 <select [(ngModel)]="filter" aria-label="Filter by type"><option value="ALL">All types</option><option>INCOME</option><option>EXPENSE</option></select></div>
 <p role="alert" *ngIf="error">{{error}}</p>
 <p class="muted" *ngIf="!visible.length">No transactions to display.</p>
 <div class="table"><table *ngIf="visible.length"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Type</th><th>Amount</th><th>Actions</th></tr></thead>
 <tbody><tr *ngFor="let e of visible"><td>{{e.date}}</td><td>{{e.description}}</td><td>{{e.category}}</td><td>{{e.type}}</td><td>{{e.amount | currency:'INR'}}</td>
 <td><button class="secondary" (click)="edit(e)">Edit</button> <button class="secondary" (click)="remove(e)">Delete</button></td></tr></tbody></table></div>
 </section></main>`
})
export class App implements OnInit {
 entries:Entry[]=[]; draft=this.blank(); editing:number|undefined; filter='ALL'; error='';
 constructor(private http:HttpClient) {}
 blank():Entry { return {description:'',amount:0,type:'EXPENSE',date:new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10),category:''}; }
 ngOnInit() { this.load(); }
 get income(){return this.entries.filter(e=>e.type==='INCOME').reduce((s,e)=>s+Number(e.amount),0);}
 get expenses(){return this.entries.filter(e=>e.type==='EXPENSE').reduce((s,e)=>s+Number(e.amount),0);}
 get visible(){return this.entries.filter(e=>this.filter==='ALL'||e.type===this.filter).sort((a,b)=>b.date.localeCompare(a.date));}
 private url='http://localhost:8080/api/entries';
 load(){this.http.get<Entry[]>(this.url).subscribe({next:v=>{this.entries=v;this.error='';},error:()=>this.error='Could not load transactions. Check the API connection.'});}
 reset(){this.editing=undefined;this.draft=this.blank();}
 edit(e:Entry){this.editing=e.id;this.draft={...e};}
 save(){const request=this.editing===undefined ? this.http.post(this.url,this.draft) : this.http.put(this.url+'/'+this.editing,this.draft);
 request.subscribe({next:()=>{this.reset();this.load();},error:()=>this.error='Could not save. Check the transaction fields.'});}
 remove(e:Entry){if(e.id===undefined || !confirm('Delete this transaction?'))return;
 this.http.delete(this.url+'/'+e.id).subscribe({next:()=>{if(this.editing===e.id)this.reset();this.load();},error:()=>this.error='Could not delete transaction.'});}
}