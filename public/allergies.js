angular.module("allergiesWeb", ["metawidget"])
.controller("allergiesController", function($scope) {

    const guestInfoDiv = document.getElementById("guest-info");

    const queryString = window.location.search;
        const urlParams = new URLSearchParams(queryString);
        const guestId = urlParams.get('guest');
        console.log('Guest ID:', guestId); // 123


      // Form config for adding a guest
  $scope.metawidgetConfig = {
    inspector: new metawidget.inspector.JsonSchemaInspector({
      properties: {
        name: { type: "string", required: true },
      }
    })
  }; 


  // Metawidget config with TableLayout for read-only table
  $scope.metawidgetConfigTable = {
    inspector: new metawidget.inspector.JsonSchemaInspector({
      type: "array",
      items: {
        properties: {
          id: { type: "string" },
          name: { type: "string" },
        }
      }
    }),
    layout: new metawidget.layout.TableLayout(),
    readOnly: true,
  };

  // Model with array of guests
  $scope.allergies = [];

  // Load guests
  $scope.loadAllergies = function() {
    axios.get("/api/allergies/guest/" + guestId)
      .then(function(response) {
        $scope.$apply(function() {
        //   $scope.guests = response.data; // just array
         $scope.allergies = response.data.map(function(g) {
            return Object.assign({}, g, { action: "" });
          });
        });
        console.log("Allergies loaded:", $scope.allergies);
      })
      .catch(function(err) {
        console.error("Failed to load allergies", err);
      });
  };

  // Save guest
  $scope.save = function() {
    axios.post("/api/allergies/add/"  + guestId, $scope.allergie)
      .then(function() {
        alert("Allergie saved!");
        $scope.$apply(function() { $scope.allergie = {}; });
        $scope.loadAllergies();
      })
      .catch(function(err) {
        console.error("Failed to save allergie", err);
        alert("Error saving allergie");
      });
  };


   // Load guests
    $scope.loadGuestsForAllergies = async function() {

        const queryString = window.location.search;
        const urlParams = new URLSearchParams(queryString);
        const guestId = urlParams.get('guest');
        console.log('Guest ID:', guestId); // 123
       
        try {
            const response = await axios.get('/api/guests/' + guestId);
            $scope.guest = response.data;

            guestInfoDiv.innerHTML = `
            <table>
            <thead>
                <tr>
                <th>Name</th><th>Email</th><th>Address</th>
                </tr>
            </thead>
            <tbody>
               
                    <tr>
                        <td>${$scope.guest.name}</td>
                        <td>${$scope.guest.emailAddress}</td>
                        <td>${$scope.guest.address}</td>
                    </tr>
            </tbody>
            </table>
        `;



            $scope.$apply(); // update Angular bindings
        } catch (err) {
            console.error('Failed to load guests', err);
        }
    };

  // Initial load
  $scope.loadAllergies();
  $scope.loadGuestsForAllergies();

});





// var app = angular.module('allergiesWeb', []);
// const guestInfoDiv = document.getElementById("guest-info");

// app.controller('allergiesController', ['$scope', function($scope) {
    
//     $scope.guests = [];

//     // Load guests
//     $scope.loadGuestsForAllergies = async function() {

//         const queryString = window.location.search;
//         const urlParams = new URLSearchParams(queryString);
//         const guestId = urlParams.get('guest');
//         console.log('Guest ID:', guestId); // 123
       
//         try {
//             const response = await axios.get('/api/guests/' + guestId);
//             $scope.guest = response.data;

//             guestInfoDiv.innerHTML = `
//             <table>
//             <thead>
//                 <tr>
//                 <th>Name</th><th>Email</th><th>Address</th>
//                 </tr>
//             </thead>
//             <tbody>
               
//                     <tr>
//                         <td>${$scope.guest.name}</td>
//                         <td>${$scope.guest.emailAddress}</td>
//                         <td>${$scope.guest.address}</td>
//                     </tr>
//             </tbody>
//             </table>
//         `;



//             $scope.$apply(); // update Angular bindings
//         } catch (err) {
//             console.error('Failed to load guests', err);
//         }
//     };

//     // Save guest
//     $scope.saveGuest = async function(guest) {
//         try {
//             await axios.post('/api/guests', guest);
//             await $scope.loadGuestsForAllergies();
//         } catch (err) {
//             console.error('Failed to add guest', err);
//         }
//     };

//     // Initial load
//     $scope.loadGuestsForAllergies();
// }]);
