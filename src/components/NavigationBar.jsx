import React from 'react'

function NavigationBar() {
  return (
    <div>
        <nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
      <div class="navbar-nav">
        <a class="nav-link active" aria-current="page" href="/">AddEmployee</a>
        <a class="nav-link" href="/search">SearchEmployee</a>
        <a class="nav-link" href="/delete">Delete Employee</a>
        
      </div>
    </div>
  </div>
</nav>
    </div>
  )
}

export default NavigationBar