module.exports = {
  searchQueries: [
    'label:bounty state:open',
    'label:"💰 bounty" state:open',
    'label:reward state:open',
    'label:"bug bounty" state:open',
    'label:hacktoberfest state:open',
    'bounty in:title state:open',
    'reward in:title state:open',
    '"$" label:bounty state:open',
    'label:"good first issue" label:bounty state:open'
  ],
  maxBountiesPerNotification: 10,
  dataFile: 'data/bounties.json'
};
