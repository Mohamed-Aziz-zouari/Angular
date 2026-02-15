import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';

@Component({
  selector: 'app-suggestion-details',
  templateUrl: './suggestion-details.component.html',
  styleUrl: './suggestion-details.component.css'
})
export class SuggestionDetailsComponent {
  suggestions: Suggestion[] = [
  {
  id: 1,
  title: 'Organiser une journée team building',
  description: 'Suggestion pour organiser une journée de team building pour renforcer lesliens entre les membres de l équipe.',
  category: 'Événements',
  date: new Date('2025-01-20'),
  status: 'acceptee',
  nbLikes:10
  },
  {
  id: 2,
  title: 'Améliorer le système de réservation',
  description: 'Proposition pour améliorer la gestion des réservations en ligne avec un système de confirmation automatique.',
  category: 'Technologie',
  date: new Date('2025-01-15'),
  status: 'refusee',
  nbLikes:0
  },
  {
  id: 3,
  title: 'Créer un système de récompenses',
  description: 'Mise en place d un programme de récompenses pour motiver les employéset reconnaître leurs efforts.',
  category: 'Ressources Humaines',
  date: new Date('2025-01-25'),
  status: 'refusee',
  nbLikes:0
  },
  {
  id: 4,
  title: 'Moderniser l interface utilisateur',
  description: 'Refonte complète de l interface utilisateur pour une meilleure expérience utilisateur.',
  category: 'Technologie',
  date: new Date('2025-01-30'),
  status: 'en_attente',
  nbLikes:0
  },
  ];
  suggestion?: Suggestion;
  id?: number;
  constructor(private ar : ActivatedRoute , private Ro:Router){
    
  }

   ngOnInit(): void {
    // const id = this.ar.snapshot.params['id'];
    // console.log(id);
    // this.Ro.navigate(['/listsugg']);
    this.ar.params.subscribe(params =>{
      this.id = Number(params['id']);
      console.log(this.id);
      this.suggestion = this.suggestions.find(s => s.id == this.id);
    })
    
    

    
    
   }
   backToList() {
    this.Ro.navigate(['/suggestions']); 
    
   }
   next() {
    const i = this.suggestions.findIndex(
      s => s.id === this.id
    );

    if (i < this.suggestions.length - 1) {
      const next = this.suggestions[i + 1];
      this.Ro.navigate(['/suggestions', next.id]);
    }
  }



}
