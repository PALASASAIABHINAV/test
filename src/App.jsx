import React, { Component } from 'react';
import './App.css';
import { BASEURL, callApi } from './lib';
class App extends Component {
  constructor()
  {
    super();
    this.state = {data:[]};
    this.getResponse = this.getResponse.bind(this);
  }
  componentDidMount()
  {
    callApi("GET", BASEURL + 'cms/courses', "", this.getResponse);
  }
  getResponse(res){
    let rdata = JSON.parse(res);
    this.setState({data: rdata});
  }
  render() {
    const {data} = this.state;
    return (
      <div className='app'>
        <div className='header'>List of Courses</div>
        <div className='content'>
          <table>
            <thead>
              <tr>
                <th>S#</th>
                <th>Course Code</th>
                <th>Course Title</th>
                <th>Credit</th>
                <th></th>
              </tr>
            </thead>
            {data.map((row)=>(
              <tr>
                <td>{row.id}</td>
                <td>{row.code}</td>
                <td>{row.title}</td>
                <td>{row.credit}</td>
                <td></td>
              </tr>
            ))}
          </table>
        </div>
        <div className='footer'>Copyright @ 2025</div>
      </div>
    );
  }
}

export default App;
